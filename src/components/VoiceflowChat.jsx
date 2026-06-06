import { useEffect } from "react";

const VoiceflowChat = () => {
  useEffect(() => {
    const v = document.createElement("script");
    v.src = "https://cdn.voiceflow.com/widget-next/bundle.mjs";
    v.type = "text/javascript";

    v.onload = async () => {
      // Esperar a que voiceflow esté listo
      const waitForVF = () =>
        new Promise((resolve) => {
          const interval = setInterval(() => {
            if (window.voiceflow?.chat) {
              clearInterval(interval);
              resolve();
            }
          }, 100);
        });

      await waitForVF();

      window.voiceflow.chat.load({
        verify: { projectID: "689f4aac4df981de6bb0d820" },
        url: "https://general-runtime.voiceflow.com",
        versionID: "production"
      });

      // 🎲 lógica después de cargar
      const nombres = [
        "Juan","María","Pedro","Ana","Luis","Laura",
        "José","Carmen","Miguel","Sofía","David","Elena",
        "Carlos","Teresa","Javier","Lucía","Andrés","Valeria",
        "Alberto","Gabriela"
      ];

      const randomIndex = Math.floor(Math.random() * nombres.length);
      const nombreBot = nombres[randomIndex];

      const nombresMasculinos = [
        "Juan","Pedro","Luis","José","Miguel",
        "David","Carlos","Javier","Andrés","Alberto"
      ];

      const colorFondo = nombresMasculinos.includes(nombreBot)
        ? "#87CEEB"
        : "#FFC0CB";

      // Esperar un poco más por seguridad
      setTimeout(() => {
        window.voiceflow.chat.updateTheme({
          general: { background: colorFondo }
        });

        window.voiceflow.chat.proactive.add({
          type: "text",
          payload: {
            message: `Hola! soy ${nombreBot} y hoy seré tu asistente. ¿Cuál es tu nombre?`
          }
        });
      }, 500);
    };

    document.body.appendChild(v);

    return () => {
      v.remove();
    };
  }, []);

  return null;
};

export default VoiceflowChat;