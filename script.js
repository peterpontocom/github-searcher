const userUrl = "https://api.github.com/users/";
let data = []


const searchInput = document.querySelector(".search-input");
const searchForm = document.querySelector(".search-form");
const errorMessage = document.querySelector(".error-message");

const avatar = document.querySelector(".avatar")
const username = document.querySelector(".username")
const followers = document.querySelector(".followers")
const following = document.querySelector(".following")
const repositories = document.querySelector(".repositories")
const bio = document.querySelector(".bio")
const profileLink = document.querySelector(".profile-link")

profileLink.addEventListener("click", () => {
  if (searchInput.value === "") {
    errorMessage.textContent = "Please enter a username first"
  }
})

searchInput.addEventListener("input", (e) => {
  if (e.target.value) {
    errorMessage.textContent = ""
  }
})

searchForm.addEventListener("submit", (e) => {
  e.preventDefault()

  if (searchInput.value === "" || searchInput.value === undefined) {
    errorMessage.textContent = "This user doesn't exist ;-;"
  }
  else {
    errorMessage.textContent = ""
    fetchUser(searchInput.value)
  }
})


async function fetchUser(githubUsername) {
  try {
    let response = await fetch(userUrl + githubUsername)
    data = await response.json()
    if (response.ok) {

      console.log(data)
      avatar.setAttribute("src", data.avatar_url)
      username.textContent = data.name
      followers.textContent = data.followers + " followers"
      following.textContent = data.following + " following"
      repositories.textContent = data.public_repos + " repositories"
      bio.textContent = data.bio
      profileLink.setAttribute("href", "https://github.com/" + githubUsername)
    }
    else {
      if (githubUsername.trim().includes(" ")) {
        sanitizeGithubUsername(githubUsername)

        errorMessage.innerHTML = `User not found. Did you mean <strong onclick="replaceInputValue('${sanitizeGithubUsername(githubUsername)}')">${sanitizeGithubUsername(githubUsername)}?</strong>`
      }
      else if (response.status === 404) {

        errorMessage.textContent = "This user doesn't exist ;-;"

      } else {
        errorMessage.innerHTML = `Something went wrong. Check your internet connection and <strong onclick="fetchUser('${githubUsername}')">Try again</strong>`
      }

    }

  } catch (error) {
    console.error(error.message)
  }
}

function sanitizeGithubUsername(input) {
  if (typeof input !== "string" || input.trim() === "") {
    return null
  }

  let usernameReplaced = input.toLocaleLowerCase().trim()
  usernameReplaced = usernameReplaced.replace(" ", "")
  usernameReplaced = usernameReplaced.replace(/[^a-z0-9-]´/g, "")
  usernameReplaced = usernameReplaced.replace(/--+/g, "-")
  usernameReplaced = usernameReplaced.replace(/^-+|-+$/g, "")
  usernameReplaced = usernameReplaced.substring(0, 39)

  return usernameReplaced || null
}

function replaceInputValue(input) {
  searchInput.value = input;
  fetchUser(input);
  errorMessage.textContent = ""
}

/*-------------------------------------------------*/

function themeSwitcher() {
  const githubLogo = document.querySelector(".github-logo")
  document.body.classList.toggle("dark-mode")
  document.body.classList.contains("dark-mode") ? githubLogo.src = "src/image/github-mark-white.svg" : githubLogo.src = "src/image/github-mark.svg"
}

const logo = document.querySelector(".logo")

logo.addEventListener("click", () => {
  location.reload()
})