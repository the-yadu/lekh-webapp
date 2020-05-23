<script>
    import { userStore } from "../../stores";
</script>

<style>
    /* your styles go here */
</style>

<form class="container p-8 mx-auto" action="/" method="POST" name="feedback" enctype="application/x-www-form-urlencoded" data-netlify="true">
    <h1 class="text-6xl ">Feedback</h1>
    <h2 class="mb-8 text-4xl">We would love to hear your thought!</h2>
    <input class="w-full p-4 mb-8 bg-transparent border rounded-lg" type="text" name="name" placeholder="Your name" value={$userStore && $userStore.name} />
    <input class="w-full p-4 mb-8 bg-transparent border rounded-lg" type="text" name="email" placeholder="Your email" value={$userStore && $userStore.email} />
    <textarea
        name="feedback"
        class="w-full p-4 mb-8 bg-transparent border rounded-lg"
        rows="8"
        placeholder="What do you think about this blog and what can we do to improve it" />
    <br />
    <button class="btn btn-primary" type="submit">Submit your feedback</button>
    <a href="/" class="btn btn-secondry" type="submit">Take me home</a>
</form>
