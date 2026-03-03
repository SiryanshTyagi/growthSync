import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Loader2, Sparkles } from "lucide-react";
import { C, font } from "../../theme/theme.js";
import styles from "./ContentGenerator.module.css";
import useProjects from "../../hooks/useProjects.js";

const promptTypes = ["Storytelling", "Educational", "Controversial", "Listicle", "Short-form"];

const ContentGenerator = ({ linkedProjectId = "" }) => {
  const [formData, setFormData] = useState({
    topic: "",
    platform: "youtube",
    niche: "",
    promptType: "Storytelling",
  });
  const [saveMode, setSaveMode] = useState("new");
  const [selectedProjectId, setSelectedProjectId] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generated, setGenerated] = useState(null);
  const { projects, loading: projectsLoading } = useProjects();
  const isLinkedMode = Boolean(linkedProjectId);

  useEffect(() => {
    if (!linkedProjectId) return;
    setSaveMode("existing");
    setSelectedProjectId(linkedProjectId);
  }, [linkedProjectId]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (saveMode === "existing" && !selectedProjectId) {
      toast.error("Please select an existing project.");
      return;
    }

    setIsGenerating(true);
    try {
      const payload = {
        topic: formData.topic,
        platform: formData.platform,
        niche: formData.niche,
        promptType: formData.promptType,
        createNew: isLinkedMode ? false : saveMode === "new",
      };

      if (isLinkedMode || saveMode === "existing") payload.projectId = selectedProjectId || linkedProjectId;

      const response = await axios.post("/api/ai/generate-content", payload);
      setGenerated(response.data);
      toast.success(saveMode === "new" ? "Content generated and saved to new project" : "Content added to selected project");
    } catch (error) {
      toast.error(error.response?.data?.message || "Content generation failed");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div style={{ fontFamily: font, animation: "fadeIn 0.3s ease" }}>
      <div className={styles.generatorGrid}>
        <div className={`${styles.leftPanel} ${styles.mainContainer}`}>
          <h3 style={{ color: C.textPrimary, fontSize: 16, marginBottom: 12 }}>Generate AI Content</h3>
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div>
              <label style={{ color: C.textSecondary, fontSize: 12 }}>Topic *</label>
              <input
                name="topic"
                value={formData.topic}
                onChange={handleInputChange}
                required
                placeholder="e.g. AI replacing entry-level jobs"
                style={{ width: "100%", marginTop: 6, background: C.bgSidebar, border: `1px solid ${C.border}`, color: C.textPrimary, borderRadius: 8, padding: "10px 12px" }}
              />
            </div>

            <div>
              <label style={{ color: C.textSecondary, fontSize: 12 }}>Platform *</label>
              <select
                name="platform"
                value={formData.platform}
                onChange={handleInputChange}
                style={{ width: "100%", marginTop: 6, background: C.bgSidebar, border: `1px solid ${C.border}`, color: C.textPrimary, borderRadius: 8, padding: "10px 12px" }}
              >
                <option value="youtube">YouTube</option>
                <option value="instagram">Instagram</option>
                <option value="x">X</option>
                <option value="reddit">Reddit</option>
              </select>
            </div>

            <div>
              <label style={{ color: C.textSecondary, fontSize: 12 }}>Niche *</label>
              <input
                name="niche"
                value={formData.niche}
                onChange={handleInputChange}
                required
                placeholder="e.g. Technology"
                style={{ width: "100%", marginTop: 6, background: C.bgSidebar, border: `1px solid ${C.border}`, color: C.textPrimary, borderRadius: 8, padding: "10px 12px" }}
              />
            </div>

            <div>
              <label style={{ color: C.textSecondary, fontSize: 12 }}>Prompt Type *</label>
              <select
                name="promptType"
                value={formData.promptType}
                onChange={handleInputChange}
                style={{ width: "100%", marginTop: 6, background: C.bgSidebar, border: `1px solid ${C.border}`, color: C.textPrimary, borderRadius: 8, padding: "10px 12px" }}
              >
                {promptTypes.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>

            {!isLinkedMode && (
              <div>
                <label style={{ color: C.textSecondary, fontSize: 12 }}>Save To *</label>
                <select
                  value={saveMode}
                  onChange={(e) => {
                    setSaveMode(e.target.value);
                    if (e.target.value === "new") setSelectedProjectId("");
                  }}
                  style={{ width: "100%", marginTop: 6, background: C.bgSidebar, border: `1px solid ${C.border}`, color: C.textPrimary, borderRadius: 8, padding: "10px 12px" }}
                >
                  <option value="new">Create a new project</option>
                  <option value="existing">Add to an existing project</option>
                </select>
              </div>
            )}

            {isLinkedMode && (
              <div style={{ color: C.accent, fontSize: 12, border: `1px solid ${C.borderAccent}`, background: C.accentDim, borderRadius: 8, padding: "10px 12px" }}>
                This content will be saved to your active project.
              </div>
            )}

            {!isLinkedMode && saveMode === "existing" && (
              <div>
                <label style={{ color: C.textSecondary, fontSize: 12 }}>Select Project *</label>
                <select
                  value={selectedProjectId}
                  onChange={(e) => setSelectedProjectId(e.target.value)}
                  disabled={projectsLoading || projects.length === 0}
                  style={{ width: "100%", marginTop: 6, background: C.bgSidebar, border: `1px solid ${C.border}`, color: C.textPrimary, borderRadius: 8, padding: "10px 12px" }}
                >
                  <option value="">
                    {projectsLoading ? "Loading projects..." : projects.length === 0 ? "No projects found" : "Choose a project"}
                  </option>
                  {projects.map((project) => (
                    <option key={project._id} value={project._id}>
                      {project.title?.trim() ? project.title : `Untitled (${new Date(project.createdAt).toLocaleDateString()})`}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <button
              type="submit"
              disabled={isGenerating || ((isLinkedMode || saveMode === "existing") && !(selectedProjectId || linkedProjectId))}
              style={{ marginTop: 4, background: C.accent, color: C.textDark, border: "none", borderRadius: 8, padding: "10px 12px", fontWeight: 700, cursor: "pointer", opacity: isGenerating ? 0.7 : 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}
            >
              {isGenerating ? <Loader2 className="animate-spin" size={16} /> : <Sparkles size={16} />}
              {isGenerating ? "Generating..." : "Generate Content"}
            </button>
          </form>
        </div>

        <div className={styles.rightPanel}>
          <div style={{ padding: "20px 24px", borderBottom: `1px solid ${C.border}` }}>
            <div style={{ background: "rgba(255,255,255,0.03)", padding: "10px 16px", borderRadius: 8, color: C.textSecondary, fontSize: 13 }}>
              Generated Output
            </div>
          </div>

          <div className={`${styles.chatArea} ${styles.mainContainer}`} style={{ display: "block" }}>
            {!generated ? (
              <div style={{ color: C.textSecondary }}>Fill the form and generate content.</div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <div>
                  <div style={{ color: C.textSecondary, fontSize: 12 }}>Title</div>
                  <div style={{ color: C.textPrimary, fontSize: 16, fontWeight: 700 }}>{generated.title || "N/A"}</div>
                </div>
                <div>
                  <div style={{ color: C.textSecondary, fontSize: 12 }}>Description</div>
                  <div style={{ color: C.textPrimary, whiteSpace: "pre-wrap" }}>{generated.description || "N/A"}</div>
                </div>
                <div>
                  <div style={{ color: C.textSecondary, fontSize: 12 }}>Script</div>
                  <div style={{ color: C.textPrimary, whiteSpace: "pre-wrap" }}>{generated.script || "N/A"}</div>
                </div>
                <div>
                  <div style={{ color: C.textSecondary, fontSize: 12 }}>Hashtags</div>
                  <div style={{ color: C.textPrimary }}>
                    {Array.isArray(generated.hashtags) ? generated.hashtags.join(" ") : "N/A"}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentGenerator;
