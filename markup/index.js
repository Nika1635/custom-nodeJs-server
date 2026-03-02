const form = document.getElementById("eventForm")

form.addEventListener("submit", async (e) => {

    e.preventDefault()

    const name = document.getElementById("name").value
    const age = document.getElementById("age").value
    const city = document.getElementById("city").value

    const newUser = {
        name,
        age: Number(age),
        city
    }

    const response = await fetch("/api", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(newUser)
    })

    const data = await response.json()

    console.log(data)

})