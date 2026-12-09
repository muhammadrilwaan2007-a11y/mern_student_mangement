import sanitizeHtml from "sanitize-html";

const sanitizeOutput = (output) => sanitizeHtml(
    typeof output === "string" ? output : "",
    {
        allowedTags: [],
        allowedAttributes: {}
    }
);

export default sanitizeOutput;
