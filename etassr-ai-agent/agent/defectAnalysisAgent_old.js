const { Ollama } = require('ollama');

const ollama = new Ollama();

async function defectAnalysis() {

    const error = `
    Scenario: Add Company
    Status: Failed

    Error:
    locator.click: strict mode violation
    `;
    /*const fs = require('fs');

const error = fs.readFileSync(
  '../reports/error.txt',
  'utf8'
);*/
/*const fs = require('fs');

const report = fs.readFileSync(
  '../reports/cucumber-report.json',
  'utf8'
);*/

    const response = await ollama.chat({
        model: 'llama3.2',
        messages: [
            {
                role: 'system',
                content: 'You are a QA Automation Lead'
            },
            {
                role: 'user',
                content: error
            }
        ]
    });

    console.log(response.message.content);
}

defectAnalysis();