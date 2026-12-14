const { Ollama } = require('ollama');
const fs = require('fs');
const path = require('path');
const ollama = new Ollama();
const reportPath = path.join(
    __dirname,
    '..',
    '..',
    'reports',
    'cucumber-report.json'
);

console.log("Reading:", reportPath);
async function defectAnalysis() {

    const report = fs.readFileSync(reportPath, 'utf8');
    const response = await ollama.chat({
        model: 'llama3.2',
        messages: [
            {
                role: 'user',
                content: `
Analyze this Cucumber execution report and identify:

1. Failed scenarios
2. Root cause
3. Recommendations

${report}
`
            }
        ]
    });

    console.log(response.message.content);
}

defectAnalysis();