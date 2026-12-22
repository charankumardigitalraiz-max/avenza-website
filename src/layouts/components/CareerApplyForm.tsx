import React, { useRef, useState } from "react";
import config from "@/config/config.json";

const CareerApplyForm: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whyApplying, setWhyApplying] = useState("");
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState(
    "Something went wrong. Please try again."
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("idle");

    if (!cvFile) {
      setStatus("error");
      setErrorMsg("Please upload your CV file (.pdf, .doc, or .docx).");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("email", email);
      formData.append("why_applying", whyApplying);
      formData.append("cv", cvFile);

      const res = await fetch(config.params.apply_form_action, {
        method: "POST",
        body: formData,
      });

      const json = await res.json().catch(() => ({}));

      if (res.ok && json.success) {
        setStatus("success");
        setName("");
        setEmail("");
        setWhyApplying("");
        setCvFile(null);
        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }
      } else {
        setStatus("error");
        setErrorMsg(json.error ?? "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error — please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white/5 rounded-2xl p-8 xl:py-10 border border-border/50 backdrop-blur-sm sticky top-26">
      <h3 className="text-h4 font-bold text-white mb-8">Apply for position</h3>

      <form
        className="space-y-5"
        action={config.params.apply_form_action}
        method="POST"
        encType="multipart/form-data"
        onSubmit={handleSubmit}
      >
        {/* Name Input */}
        <div>
          <input
            type="text"
            placeholder="Name"
            className="form-input w-full"
            required
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        {/* Email Input */}
        <div>
          <input
            type="email"
            placeholder="Email Address"
            className="form-input w-full"
            required
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        {/* CV Upload */}
        <div>
          <label className="block w-full cursor-pointer">
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              accept=".pdf,.doc,.docx"
              name="cv"
              required
              onChange={(e) => setCvFile(e.target.files?.[0] ?? null)}
            />
            <div className="form-input rounded-full! border border-dashed border-border px-6 py-5 flex items-center gap-3 transition hover:border-primary">
              <svg
                className="w-4 h-4 text-primary shrink-0"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                ></path>
              </svg>
              {cvFile ? (
                <span className="text-white font-medium truncate">
                  {cvFile.name}
                </span>
              ) : (
                <>
                  <span className="text-white font-medium">Upload CV file</span>
                  <span className="text-text text-sm">or drag and drop</span>
                </>
              )}
            </div>
          </label>
        </div>

        {/* Why Applying */}
        <div>
          <textarea
            placeholder="Why are you applying?"
            className="form-input rounded-4xl! w-full resize-none"
            rows={4}
            required
            name="why_applying"
            value={whyApplying}
            onChange={(e) => setWhyApplying(e.target.value)}
          ></textarea>
        </div>

        {status === "success" && (
          <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/30 px-4 py-3 text-emerald-300 text-sm">
            Application submitted! We&apos;ll review it and get back to you.
          </div>
        )}
        {status === "error" && (
          <div className="rounded-xl bg-red-500/10 border border-red-500/30 px-4 py-3 text-red-300 text-sm">
            {errorMsg}
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="btn btn-primary w-full disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? "Submitting..." : "Apply Now"}
        </button>
      </form>
    </div>
  );
};

export default CareerApplyForm;
