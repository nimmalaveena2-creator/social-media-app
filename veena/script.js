function follow() {
    document.getElementById("status").innerHTML = "Following";
}

function addPost() {

    let text = document.getElementById("postText").value;

    if (text === "") {
        alert("Enter a post");
        return;
    }

    let post = document.createElement("div");
    post.className = "post";

    post.innerHTML = `
        <p>${text}</p>

        <button onclick="like(this)">Like (0)</button><br><br>

        <input type="text" placeholder="Write a comment">

        <button onclick="comment(this)">Comment</button>

        <p></p>
    `;

    document.getElementById("posts").prepend(post);

    document.getElementById("postText").value = "";
}

function like(button) {
    let count = parseInt(button.innerHTML.match(/\d+/)[0]);
    count++;
    button.innerHTML = "Like (" + count + ")";
}

function comment(button) {

    let input = button.previousElementSibling;
    let output = button.nextElementSibling;

    if (input.value === "") {
        alert("Enter a comment");
        return;
    }

    output.innerHTML = "<b>Comment:</b> " + input.value;
    input.value = "";
}