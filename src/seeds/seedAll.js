const { runUsers } = require('./seedUsers');
const { runComments } = require('./seedComment');
const { runPosts } = require('./seedPosts');

async function run() {
    try {
        await runUsers();
        await runPosts();
        await runComments();
        console.log('seeds completados')
    } catch (err) {
        console.error('Error al correr las seeds', err)
    }
}

run();