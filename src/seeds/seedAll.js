const { runUsers } = require('./seedUsers');
const { runComments } = require('./seedComment');
const { runPosts } = require('./seedPosts');
const { runTags } = require('./seedTag');

async function run() {
    try {
        await runUsers();
        await runTags();
        await runPosts();
        await runComments();
        console.log('seeds completados')
    } catch (err) {
        console.error('Error al correr las seeds', err)
    }
}

run();