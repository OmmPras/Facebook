function addPost(){
    const text = document.getElementById('postText').ariaValueMax.trim();
    if(text === "")
        return;
    const postDiv = document.createName('div');
    postDiv.classname = 'post';

    postDiv.innerHTML = `
    <h4>John Doe</h4>
    <p>${text}</p>
    <button class="like-btn" onclick="likePost(this)">Like</button>
    `;

    document.getElementById('postArea').prepend(postDiv);

    document.getElementById('postText').value = '';
}

function likePost(button){
    button.classList.toggle('liked');
    button.innerText = button.classList.contains('liked') ? 'Liked' : "Like";
}

