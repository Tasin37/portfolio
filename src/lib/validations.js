const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validate contact form payload on both client and server.
 * Includes a hidden honeypot field (`website`) for basic bot filtering.
 */
export function validateContactPayload(payload) {
  const errors = {};

  const name = typeof payload?.name === "string" ? payload.name.trim() : "";
  const email = typeof payload?.email === "string" ? payload.email.trim() : "";
  const subject = typeof payload?.subject === "string" ? payload.subject.trim() : "";
  const message = typeof payload?.message === "string" ? payload.message.trim() : "";
  const website = typeof payload?.website === "string" ? payload.website.trim() : "";

  if (website.length > 0) {
    return {
      valid: false,
      isSpam: true,
      errors: { form: "Submission rejected." },
      data: null,
    };
  }

  if (name.length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  } else if (name.length > 100) {
    errors.name = "Name must be 100 characters or fewer.";
  }

  if (!email) {
    errors.email = "Please enter your email address.";
  } else if (!EMAIL_REGEX.test(email) || email.length > 160) {
    errors.email = "Please enter a valid email address.";
  }

  if (subject.length > 140) {
    errors.subject = "Subject must be 140 characters or fewer.";
  }

  if (message.length < 10) {
    errors.message = "Please include a message of at least 10 characters.";
  } else if (message.length > 3000) {
    errors.message = "Message must be 3,000 characters or fewer.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    isSpam: false,
    errors,
    data: { name, email, subject, message },
  };
}
