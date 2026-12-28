export const DEVELOPER = {
  name: "Rahul",
  email: "rahul7497678@gmail.com",
  phone: "+916377408633",
  address: "Sikar, Rajasthan, 332602, India",
};

export const APP_NAME = "AgriQuiz";

export const DELETION_EMAIL = `mailto:${DEVELOPER.email}?subject=${encodeURIComponent(
  "AgriQuiz Account Deletion Request"
)}&body=${encodeURIComponent(
  "Hello AgriQuiz Team,\n\n" +
    "I request permanent deletion of my AgriQuiz account and associated personal data.\n\n" +
    "Registered email address:\n\n" +
    "Thank you."
)}`;