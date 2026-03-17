const core = require('@actions/core');

async function run() {
    try {
        const bucket = core.getInput('bucket', { required: true });
        const source = core.getInput('source', { required: true });

        const message = `Received source='${source}' and bucket='${bucket}'`;

        core.info(message);
        core.setOutput('message', message);
    } catch (error) {
        core.setFailed(error instanceof Error ? error.message : String(error));
    }
}

run();
