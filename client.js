fetch("http://localhost:3000").then(response => {
    console.log(response);
    response.text().then(data => {
        console.log(data);
    })
});