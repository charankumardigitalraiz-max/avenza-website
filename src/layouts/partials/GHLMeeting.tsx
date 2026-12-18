import React, { useEffect } from "react";

interface GHLMeetingProps {
  schedulerUrl?: string;
}

const GHLMeeting: React.FC<GHLMeetingProps> = ({ schedulerUrl = "" }) => {
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://api.leadconnectorhq.com/js/form_embed.js";
    script.async = true;
    document.body.appendChild(script);

    const modal = document.getElementById("ghl-modal");
    const modalContent = modal?.querySelector("div");
    const closeBtn = document.getElementById("close-ghl-modal");
    const iframe = document.getElementById("ghl-iframe") as HTMLIFrameElement;
    const triggers = document.querySelectorAll("[data-ghl-trigger]");

    function openModal() {
      if (!modal || !iframe || !modalContent) return;

      if (!iframe.src || iframe.src === window.location.href) {
        iframe.src = iframe.getAttribute("data-src") || "";
      }

      modal.classList.remove("hidden");
      modal.classList.add("flex");

      setTimeout(() => {
        modal.classList.replace("opacity-0", "opacity-100");
        modalContent.classList.replace("scale-95", "scale-100");
      }, 10);

      document.body.style.overflow = "hidden";
    }

    function closeModal() {
      if (!modal || !modalContent) return;

      modal.classList.replace("opacity-100", "opacity-0");
      modalContent.classList.replace("scale-100", "scale-95");

      setTimeout(() => {
        modal.classList.replace("flex", "hidden");
        modal.classList.add("hidden");
      }, 300);

      document.body.style.overflow = "";
    }

    const handleTriggerClick = (e: Event) => {
      e.preventDefault();
      openModal();
    };

    const handleBackdropClick = (e: MouseEvent) => {
      if (e.target === modal) {
        closeModal();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !modal?.classList.contains("hidden")) {
        closeModal();
      }
    };

    triggers.forEach((trigger) => {
      trigger.addEventListener("click", handleTriggerClick);
    });
    closeBtn?.addEventListener("click", closeModal);
    modal?.addEventListener("click", handleBackdropClick);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      triggers.forEach((trigger) => {
        trigger.removeEventListener("click", handleTriggerClick);
      });
      closeBtn?.removeEventListener("click", closeModal);
      modal?.removeEventListener("click", handleBackdropClick);
      window.removeEventListener("keydown", handleKeyDown);
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  return (
    <div
      id="ghl-modal"
      className="fixed inset-0 z-100 hidden items-center justify-center bg-black/80 backdrop-blur-sm transition-all duration-300 opacity-0 px-4"
    >
      <div className="relative w-full max-w-3xl min-h-[500px] h-[800px] max-h-[90vh] bg-white rounded-3xl overflow-hidden shadow-2xl transform scale-95 transition-transform duration-300">
        <button
          id="close-ghl-modal"
          className="absolute top-5 right-5 z-101 w-10 h-10 flex items-center justify-center rounded-full bg-black/5 hover:bg-black/10 text-black/50 hover:text-black transition-all duration-200 border border-black/5 group"
          aria-label="Close modal"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-6 h-6 transform group-hover:rotate-90 transition-transform"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            ></path>
          </svg>
        </button>

        <div className="w-full h-full overflow-hidden bg-white">
          <iframe
            id="ghl-iframe"
            src=""
            data-src={schedulerUrl}
            className="w-full h-full"
            frameBorder="0"
            title="Schedule a Meeting"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default GHLMeeting;
