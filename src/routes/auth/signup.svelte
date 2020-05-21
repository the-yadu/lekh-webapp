<script>
    import { api } from "../../helpers";
    import { userStore } from "../../stores";
    import get from "lodash/get";
    import { goto } from "@sapper/app";
    let user = {
        name: "",
        username: "",
        email: "",
        password: "",
        repeatPassword: ""
    };
    // your script goes here
    async function signup() {
        try {
            if (user.name && user.password === user.repeatPassword) {
                let response = await api
                    .post("/auth/local/register", {
                        name: user.name,
                        username: user.username,
                        email: user.email,
                        password: user.password
                    })
                    .catch(error => {
                        let errorMessage = get(error, "response.data.message[0].messages[0]");
                        if (errorMessage) {
                            if (get(errorMessage, "id") === "Auth.form.error.email.taken") {
                                alert("You are already our user, Please use signin/login to proceed");
                                goto("/auth/signin");
                            } else {
                                alert(errorMessage.message);
                            }
                        } else {
                            alert("Something went wrong");
                        }
                    });

                // Update user Display name because it wont be created at the time of user creation : Strapi restriction
                let { data: profile } = await api.put(
                    "/users/" + response.data.user.id,
                    {
                        name: user.name
                    },
                    {
                        headers: {
                            Authorization: "Bearer " + response.data.jwt
                        }
                    }
                );
                // Handle success.
                localStorage.setItem("jwt", response.data.jwt);
                localStorage.setItem("user", JSON.stringify(profile));
                userStore.update(val => (val = profile));

                goto("/u/me");
            } else {
                alert("May be Password didnt match or your left 1 of the field empty");
            }
        } catch (error) {
            console.log(error);
            alert("Oops! we got some error");
        }
    }
</script>

<div class="container max-w-md mx-auto text-center">
    <h1 class="text-6xl">Signup</h1>
    <hr />
    <div class="grid grid-cols-2 gap-3 mt-20">
        <input type="text" class="p-2 border border-b rounded " placeholder="* Name" bind:value={user.name} />
        <input type="text" class="p-2 border border-b rounded " placeholder="* Username" bind:value={user.username} />
        <input type="text" class="col-span-2 p-2 border border-b rounded " placeholder="* Email" bind:value={user.email} />
        <input type="password" class="p-2 border border-b rounded " placeholder="* Passsword" bind:value={user.password} />
        <input type="password" class="p-2 border border-b rounded " placeholder="* Repeat password" bind:value={user.repeatPassword} />
    </div>
    <p class="p-2 text-left text-gray-500 ">* is mandatory</p>
    <button class="w-full m-2 btn btn-primary" on:click={signup}>Signup</button>
    <br />
    <button class="w-full m-2 btn btn-secondary" on:click={() => goto('/')}>Cancel</button>
</div>
