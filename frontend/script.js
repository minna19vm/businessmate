// Wait for the DOM to fully load
document.addEventListener('DOMContentLoaded', () => {
    console.log("Business Health System Initialized...");

    // 1. Handle File Uploads (for upload.html)
    const uploadForm = document.getElementById('uploadForm');
    if (uploadForm) {
        uploadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const fileInput = document.getElementById('businessData');
            if (fileInput.files.length > 0) {
                alert(`Processing ${fileInput.files[0].name}... AI is analyzing your data.`);
                // Here you would typically send the file to a server
            } else {
                alert("Please select a file first!");
            }
        });
    }

    // 2. Simple AI "Chat" Simulation (for ai.html)
    const aiBtn = document.querySelector('.btn');
    const aiOutput = document.getElementById('ai-output');
    
    if (aiBtn && aiOutput) {
        aiBtn.addEventListener('click', () => {
            aiOutput.innerHTML = "<p style='color: var(--primary);'><strong>AI is thinking...</strong></p>";
            
            setTimeout(() => {
                aiOutput.innerHTML = `
                    <p><strong>Analysis Complete:</strong></p>
                    <ul>
                        <li>Revenue trend is up by 12%</li>
                        <li>High risk detected in "Operational Costs"</li>
                        <li>Recommendation: Optimize supply chain logistics.</li>
                    </ul>
                `;
            }, 1500);
        });
    }
});