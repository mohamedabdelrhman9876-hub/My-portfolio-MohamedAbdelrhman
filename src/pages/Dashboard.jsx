import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc
} from "firebase/firestore";
import { signOut } from "firebase/auth";
import { auth, db, getOwnerUid } from "../firebase/firebase";
import { useAuth } from "../auth/AuthContext";
import { useToast } from "../components/Toast";
import { BlogArticleGrid, BlogSubscribeForm } from "../components/BlogContent";
import SectionHeading from "../components/SectionHeading";
import Sidebar, { sidebarItems } from "../components/Sidebar";
import usePageTitle from "../hooks/usePageTitle";

function DeleteMessageDialog({ onCancel, onConfirm, busy }) {
  useEffect(() => {
    const closeOnEscape = (event) => {
      if (event.key === "Escape" && !busy) onCancel();
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [busy, onCancel]);

  return (
    <div className="confirm-overlay" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget && !busy) onCancel();
    }}>
      <div className="confirm-dialog" role="dialog" aria-modal="true" aria-labelledby="deleteMessageTitle">
        <p id="deleteMessageTitle">Are you sure you want to delete this message?</p>
        <div className="confirm-actions">
          <button type="button" onClick={onCancel} disabled={busy}>Cancel</button>
          <button type="button" className="confirm-delete" onClick={onConfirm} disabled={busy}>
            {busy ? "Deleting..." : "Confirm Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}

export function Dashboard() {
  usePageTitle("Dashboard");
  const { user } = useAuth();
  const showToast = useToast();
  const navigate = useNavigate();
  const ownerUid = getOwnerUid();
  const canManageBlog = !ownerUid || ownerUid === "YOUR_OWNER_UID" || ownerUid === "DEMO_OWNER_UID" || user.uid === ownerUid;
  const canAccessMessages = !ownerUid || ownerUid === "YOUR_OWNER_UID" || ownerUid === "DEMO_OWNER_UID" || user.uid === ownerUid;
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activePanel, setActivePanel] = useState("dashboard-home");
  const [posts, setPosts] = useState([]);
  const [postsStatus, setPostsStatus] = useState("");
  const [messages, setMessages] = useState([]);
  const [messagesStatus, setMessagesStatus] = useState("Loading messages...");
  const [refreshVersion, setRefreshVersion] = useState(0);
  const [postForm, setPostForm] = useState({ id: "", title: "", excerpt: "", content: "" });
  const [postError, setPostError] = useState("");
  const [savingPost, setSavingPost] = useState(false);
  const [deleteMessageId, setDeleteMessageId] = useState("");
  const [deletingMessage, setDeletingMessage] = useState(false);
  const [busyMessageId, setBusyMessageId] = useState("");

  useEffect(() => {
    const requestedPanel = window.location.hash.slice(1);
    if (sidebarItems.some(([id]) => id === requestedPanel)) setActivePanel(requestedPanel);
  }, []);

  useEffect(() => {
    if (!canManageBlog) {
      setPosts([]);
      setPostsStatus("Only the authorized portfolio owner can manage posts.");
      return undefined;
    }

    const postsQuery = query(collection(db, "posts"), orderBy("createdAt", "desc"));
    return onSnapshot(postsQuery, (snapshot) => {
      setPosts(snapshot.docs.map((postSnapshot) => ({ id: postSnapshot.id, ...postSnapshot.data() })));
      setPostsStatus("");
    }, (error) => {
      console.error("Error fetching posts:", error);
      setPostsStatus("Unable to load posts. Check Firestore Rules.");
    });
  }, [canManageBlog]);

  useEffect(() => {
    if (!canAccessMessages) {
      setMessages([]);
      setMessagesStatus("Access restricted: only the authorized portfolio owner can read messages.");
      return undefined;
    }

    setMessagesStatus("Loading messages...");
    const messagesQuery = query(collection(db, "messages"), orderBy("createdAt", "desc"));
    return onSnapshot(messagesQuery, (snapshot) => {
      setMessages(snapshot.docs.map((messageSnapshot) => ({
        id: messageSnapshot.id,
        ...messageSnapshot.data()
      })));
      setMessagesStatus(snapshot.empty ? "No messages found." : "");
    }, (error) => {
      console.error("Error fetching messages:", error);
      setMessagesStatus("Error loading messages. Check Firestore Rules.");
    });
  }, [canAccessMessages, refreshVersion]);

  const unreadCount = useMemo(() => messages.filter((message) => message.read !== true).length, [messages]);
  const profileName = user.displayName || user.email?.split("@")[0] || "User";
  const profileCreatedAt = user.metadata?.creationTime
    ? new Date(user.metadata.creationTime).toLocaleDateString()
    : "N/A";

  const changePanel = (event, panelId) => {
    event.preventDefault();
    setActivePanel(panelId);
    setSidebarOpen(false);
    window.history.replaceState(null, "", `#${panelId}`);
  };

  const changePostField = (event) => {
    const { name, value } = event.target;
    setPostForm((current) => ({ ...current, [name]: value }));
  };

  const resetPostForm = () => {
    setPostForm({ id: "", title: "", excerpt: "", content: "" });
    setPostError("");
  };

  const savePost = async (event) => {
    event.preventDefault();
    const title = postForm.title.trim();
    const excerpt = postForm.excerpt.trim();
    const content = postForm.content.trim();

    if (title.length < 3 || title.length > 120) {
      setPostError("Title must be between 3 and 120 characters.");
      return;
    }
    if (excerpt.length < 20 || excerpt.length > 250) {
      setPostError("Excerpt must be between 20 and 250 characters.");
      return;
    }
    if (content.length < 50 || content.length > 12000) {
      setPostError("Content must be between 50 and 12000 characters.");
      return;
    }
    if (!canManageBlog) {
      setPostError("Only the authorized portfolio owner can manage posts.");
      return;
    }

    setSavingPost(true);
    setPostError("");
    try {
      if (postForm.id) {
        await updateDoc(doc(db, "posts", postForm.id), {
          title,
          imageUrl: "",
          excerpt,
          content,
          updatedAt: serverTimestamp()
        });
        showToast("Post updated successfully.");
      } else {
        await addDoc(collection(db, "posts"), {
          title,
          imageUrl: "",
          excerpt,
          content,
          ownerUid: user.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp()
        });
        showToast("Post published successfully.");
      }
      resetPostForm();
    } catch (error) {
      console.error("Post save failed:", error);
      setPostError(error.message || "Unable to save this post. Please try again.");
    } finally {
      setSavingPost(false);
    }
  };

  const editPost = (post) => {
    setPostForm({
      id: post.id,
      title: post.title || "",
      excerpt: post.excerpt || "",
      content: post.content || ""
    });
    setPostError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deletePost = async (postId) => {
    try {
      await deleteDoc(doc(db, "posts", postId));
      showToast("Post deleted successfully.");
    } catch (error) {
      console.error("Delete post failed:", error);
      showToast("Unable to delete this post.", true);
    }
  };

  const toggleMessageRead = async (message) => {
    setBusyMessageId(message.id);
    try {
      await updateDoc(doc(db, "messages", message.id), { read: message.read !== true });
    } catch (error) {
      console.error("Message status update failed:", error);
      showToast("Failed to update message status.", true);
    } finally {
      setBusyMessageId("");
    }
  };

  const deleteMessage = async () => {
    if (!deleteMessageId) return;
    setDeletingMessage(true);
    try {
      await deleteDoc(doc(db, "messages", deleteMessageId));
      setDeleteMessageId("");
      showToast("Message deleted successfully.");
    } catch (error) {
      console.error("Message delete failed:", error);
      showToast("Unable to delete this message.", true);
    } finally {
      setDeletingMessage(false);
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      localStorage.removeItem("portfolioOwnerUid");
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
      showToast("Failed to log out. Please try again.", true);
    }
  };

  return (
    <div className="dashboard-page">
      <div className="dashboard-layout">
        <Sidebar
          open={sidebarOpen}
          activePanel={activePanel}
          onToggle={() => setSidebarOpen((open) => !open)}
          onNavigate={changePanel}
          onLogout={logout}
        />

        <div className="dashboard-shell">
          {activePanel === "dashboard-home" && (
            <section id="dashboard-home" className="dashboard-panel visible">
              <div className="dashboard-heading">
                <div>
                  <p className="small-title">Private Area</p>
                  <h1>Dashboard</h1>
                  <p>Welcome, <strong>{profileName}</strong></p>
                </div>
                <a href="/" className="btn btn-outline">View Portfolio</a>
              </div>
              <div className="dashboard-cards">
                <article className="dashboard-card user-card">
                  <div className="dashboard-card-icon"><i className="fas fa-user"></i></div>
                  <div><span>Name</span><strong>{user.displayName || "—"}</strong></div>
                </article>
                <article className="dashboard-card user-card">
                  <div className="dashboard-card-icon"><i className="fas fa-envelope"></i></div>
                  <div><span>Email</span><strong>{user.email || "—"}</strong></div>
                </article>
                <article className="dashboard-card user-card">
                  <div className="dashboard-card-icon"><i className="fas fa-fingerprint"></i></div>
                  <div><span>User ID</span><strong>{user.uid || "—"}</strong></div>
                </article>
                <article className="dashboard-card user-card">
                  <div className="dashboard-card-icon"><i className="fas fa-calendar"></i></div>
                  <div><span>Account Created</span><strong>{profileCreatedAt}</strong></div>
                </article>
                <article className="dashboard-card total-card">
                  <div className="dashboard-card-icon"><i className="fas fa-inbox"></i></div>
                  <div><span>Total Messages</span><strong>{canAccessMessages ? `${messages.length} (${unreadCount} unread)` : "—"}</strong></div>
                </article>
              </div>
            </section>
          )}

          {activePanel === "blog" && (
            <section id="blog" className="dashboard-panel visible page section blog-section">
              <SectionHeading
                eyebrow="My Articles & Tutorials"
                title="Blog"
                description="Tips, tutorials and insights about web development, programming and technology."
              />
              <BlogArticleGrid />
              <BlogSubscribeForm idPrefix="dashboardSubscribeEmail" />
            </section>
          )}

          {activePanel === "posts" && (
            <section id="posts" className="dashboard-panel visible">
              <div className="content-panel posts-panel">
                <div className="messages-heading">
                  <div><p className="small-title">Latest</p><h2>Posts</h2></div>
                </div>
                {canManageBlog ? (
                  <form className="post-form" onSubmit={savePost} noValidate>
                    <div className="form-grid">
                      <label htmlFor="postTitle">Post title
                        <input id="postTitle" name="title" type="text" placeholder="Enter blog title" value={postForm.title} onChange={changePostField} />
                      </label>
                    </div>
                    <label htmlFor="postExcerpt">Excerpt
                      <textarea id="postExcerpt" name="excerpt" rows="2" placeholder="Short summary" value={postForm.excerpt} onChange={changePostField}></textarea>
                    </label>
                    <label htmlFor="postContent">Content
                      <textarea id="postContent" name="content" rows="5" placeholder="Write your article content" value={postForm.content} onChange={changePostField}></textarea>
                    </label>
                    <small className="error" role="alert">{postError}</small>
                    <div className="form-actions">
                      <button className="mini-btn" type="submit" disabled={savingPost}>{savingPost ? "Saving..." : postForm.id ? "Update Post" : "Save Post"}</button>
                      {postForm.id && <button className="mini-btn dark" type="button" onClick={resetPostForm}>Cancel</button>}
                    </div>
                  </form>
                ) : <p className="messages-status">{postsStatus}</p>}
                <div className="posts-list" style={{ marginTop: 20 }}>
                  {postsStatus && canManageBlog ? <p className="messages-status">{postsStatus}</p> : null}
                  {canManageBlog && !posts.length && !postsStatus && <div className="post-row"><strong>No additional posts.</strong><span>Publish a new article to begin.</span></div>}
                  {canManageBlog && posts.map((post) => (
                    <article className="post-row" key={post.id}>
                      <strong>{post.title || "Untitled article"}</strong>
                      <p>{(post.excerpt || post.content || "").slice(0, 180)}{(post.excerpt || post.content || "").length > 180 ? "..." : ""}</p>
                      <div className="card-actions" style={{ marginTop: 10 }}>
                        <button className="mini-btn" type="button" onClick={() => editPost(post)}>Edit</button>
                        <button className="mini-btn dark" type="button" onClick={() => deletePost(post.id)}>Delete</button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          )}

          {activePanel === "messages" && (
            <section id="messages" className="dashboard-panel visible">
              <div className="messages-panel">
                <div className="messages-heading">
                  <div><p className="small-title">Inbox</p><h2>Messages</h2></div>
                  <button className="mini-btn" type="button" onClick={() => setRefreshVersion((version) => version + 1)}>
                    <i className="fas fa-rotate"></i> Refresh
                  </button>
                </div>
                {messagesStatus && <div className={`messages-status${messagesStatus.startsWith("Error") ? " error" : ""}`} role="status">{messagesStatus}</div>}
                <div className="messages-list">
                  {messages.map((message) => {
                    const isRead = message.read === true;
                    const date = message.createdAt?.toDate ? message.createdAt.toDate().toLocaleString() : "Just now";
                    return (
                      <article className={`message-card ${isRead ? "read" : "unread"}`} key={message.id}>
                        <div className="message-top">
                          <div className="message-sender">
                            <h3>{message.name || "Unknown"} ({message.email || "N/A"})</h3>
                            <a href={`mailto:${message.email || ""}`}>Reply by email</a>
                          </div>
                          <span className="message-meta">{date}</span>
                        </div>
                        <p className="message-subject">Subject: {message.subject || "No subject"}</p>
                        <p className="message-body">{message.message || ""}</p>
                        <div className="message-actions">
                          <button className="mini-btn toggle-read-btn" type="button" disabled={busyMessageId === message.id} onClick={() => toggleMessageRead(message)}>
                            {isRead ? "Mark as Unread" : "Mark as Read"}
                          </button>
                          <button className="mini-btn delete-msg-btn" type="button" onClick={() => setDeleteMessageId(message.id)}>
                            <i className="fas fa-trash"></i> Delete
                          </button>
                          <span className={`message-read-state${isRead ? " is-read" : ""}`}>{isRead ? "Read" : "Unread"}</span>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </section>
          )}

          {activePanel === "users" && (
            <section id="users" className="dashboard-panel visible">
              <div className="content-panel posts-panel">
                <div className="messages-heading"><div><p className="small-title">Members</p><h2>Users</h2></div></div>
                <div className="users-list">Admin session active.</div>
              </div>
            </section>
          )}
        </div>
      </div>
      {deleteMessageId && <DeleteMessageDialog onCancel={() => setDeleteMessageId("")} onConfirm={deleteMessage} busy={deletingMessage} />}
    </div>
  );
}
