const form = document.querySelector("#contact-form");

if (form) {
    const status = document.querySelector("#form-status");
    const fields = [
        { input: document.querySelector("#name"), error: document.querySelector("#name-error") },
        { input: document.querySelector("#email"), error: document.querySelector("#email-error") },
        { input: document.querySelector("#subject"), error: document.querySelector("#subject-error") },
        { input: document.querySelector("#message"), error: document.querySelector("#message-error") }
    ];

    const validateField = ({ input, error }) => {
        const isValid = input.checkValidity();
        input.setAttribute("aria-invalid", String(!isValid));
        error.hidden = isValid;
        return isValid;
    };

    fields.forEach((field) => {
        field.input.addEventListener("blur", () => validateField(field));
        field.input.addEventListener("input", () => {
            if (field.input.getAttribute("aria-invalid") === "true") {
                validateField(field);
            }
        });
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const invalidFields = fields.filter((field) => !validateField(field));

        if (invalidFields.length > 0) {
            status.className = "form-status error";
            status.textContent = `Please correct ${invalidFields.length} highlighted field${invalidFields.length === 1 ? "" : "s"}.`;
            invalidFields[0].input.focus();
            return;
        }

        status.className = "form-status success";
        status.textContent = "Thank you. Your message passed validation and is ready to be sent.";
        form.reset();
        fields.forEach(({ input, error }) => {
            input.removeAttribute("aria-invalid");
            error.hidden = true;
        });
    });
}


// Bonus API interaction: retrieve a sample task and display it in the page.
const apiButton = document.querySelector("#load-api-result");

if (apiButton) {
    const apiResult = document.querySelector("#api-result");

    apiButton.addEventListener("click", async () => {
        apiButton.disabled = true;
        apiResult.className = "api-result loading";
        apiResult.textContent = "Loading a sample task...";

        try {
            const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");

            if (!response.ok) {
                throw new Error(`API request failed with status ${response.status}.`);
            }

            const task = await response.json();
            apiResult.className = "api-result success";
            apiResult.textContent = `Sample task: ${task.title}`;
        } catch (error) {
            apiResult.className = "api-result error";
            apiResult.textContent = "The sample task could not be loaded. Please try again.";
            console.error(error);
        } finally {
            apiButton.disabled = false;
        }
    });
}


// Milestone 4 DOM interaction: expand or collapse project details.
const detailsButton = document.querySelector(".details-button");

if (detailsButton) {
    const detailsPanel = document.querySelector("#cybersecurity-details");

    detailsButton.addEventListener("click", () => {
        const isExpanded = detailsButton.getAttribute("aria-expanded") === "true";
        detailsButton.setAttribute("aria-expanded", String(!isExpanded));
        detailsPanel.hidden = isExpanded;
        detailsButton.textContent = isExpanded ? "Show Details" : "Hide Details";
    });
}
