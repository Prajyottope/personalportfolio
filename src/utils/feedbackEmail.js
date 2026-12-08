import emailjs from "@emailjs/browser";

export const FEEDBACK_EMAIL = "prajyottope37@gmail.com";

export const sendFeedbackEmail = async ({ name, email, message }) => {
  const serviceId = import.meta.env.VITE_APP_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY;

  if (serviceId && templateId && publicKey) {
    await emailjs.send(
      serviceId,
      templateId,
      {
        user_name: name,
        my_name: "Tope Prajyot Bhausaheb",
        user_email: email,
        my_email: FEEDBACK_EMAIL,
        user_message: message,
        message,
        name,
        email,
      },
      publicKey
    );
    return;
  }

  const response = await fetch(
    `https://formsubmit.co/ajax/${FEEDBACK_EMAIL}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        message,
        _subject: `Portfolio feedback from ${name}`,
        _captcha: "false",
      }),
    }
  );

  if (!response.ok) {
    throw new Error(`Feedback delivery failed (${response.status})`);
  }
};
