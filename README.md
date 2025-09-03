# GitHub Searcher

## Overview

GitHub Searcher is a web application that allows users to search for GitHub profiles by entering a GitHub username. The application fetches and displays key information about the user, including their avatar, name, bio, number of followers, following, and public repositories. It features a clean, responsive design with a dark mode toggle and error handling for invalid usernames or failed API requests.

## Features

- **User Search**: Enter a GitHub username to retrieve and display the user's profile information using the GitHub API.
- **Profile Display**: Shows the user's avatar, name, bio, follower count, following count, and number of public repositories.
- **Direct Profile Link**: Provides a clickable link to visit the user's GitHub profile.
- **Dark Mode Toggle**: Switch between light and dark themes for better accessibility and user experience.
- **Error Handling**: Displays meaningful error messages for invalid usernames, non-existent users, or network issues, with suggestions for sanitized usernames when applicable.
- **Responsive Design**: Optimized for various screen sizes with a clean and modern layout.
- **Portfolio Link**: Includes a link to the developer's portfolio for further exploration.

## Technologies Used

- **HTML5**: Structures the application with a header, search form, and profile display section.
- **CSS3**: Styles the application using custom properties (CSS variables), flexbox for layout, and the Nunito font from Google Fonts. Includes responsive design and dark mode styling.
- **JavaScript (ES6+)**: Handles API requests, DOM manipulation, event listeners, and theme switching logic.
- **GitHub API**: Fetches user data from `https://api.github.com/users/{username}`.
- **Phosphor Icons**: Used for icons (loaded via CDN).
- **GitHub Logo**: Custom SVG logos for light and dark themes.

## How It Works

1. **Search Functionality**:
   - Users enter a GitHub username in the search input field and submit the form.
   - The application sends a request to the GitHub API to fetch the user's data.
   - If the request is successful, the profile section updates with the user's avatar, name, bio, followers, following, and public repositories. A link to the user's GitHub profile is also provided.
   - If the username is invalid or the user doesn't exist, an error message is displayed. For usernames with spaces, the app suggests a sanitized version (e.g., removing spaces) that users can click to retry the search.

2. **Theme Switching**:
   - A "Theme" button toggles between light and dark modes, updating the color scheme and GitHub logo (black in light mode, white in dark mode).
   - CSS custom properties ensure smooth transitions for theme changes.

3. **Error Handling**:
   - Empty input: Displays "Please enter a username first" if the user clicks the profile link without searching.
   - Invalid username: Shows "This user doesn't exist ;-;" for 404 responses or suggests a sanitized username if spaces are detected.
   - Network issues: Prompts the user to check their internet connection and try again.

4. **Navigation**:
   - Clicking the "GitHub Searcher" logo reloads the page, resetting the application.
   - A portfolio link directs users to the developer's GitHub profile (`https://github.com/peterpontocom`).
   - A GitHub logo links to the developer's GitHub profile for quick access.

## Installation

To run the application locally:

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/github-searcher.git
   ```

2. Navigate to the project directory:
   ```bash
   cd github-searcher
   ```

3. Ensure the following files are in the project directory:
   - `index.html`: The main HTML file.
   - `style.css`: The stylesheet.
   - `script.js`: The JavaScript logic.
   - `src/image/github-mark.svg`: GitHub logo for light mode.
   - `src/image/github-mark-white.svg`: GitHub logo for dark mode.

4. Open `index.html` in a web browser using a local server (e.g., via VS Code's Live Server extension or by running):
   ```bash
   npx live-server
   ```

## Usage

1. Open the application in a web browser.
2. Enter a GitHub username in the search bar and click "Search".
3. View the user's profile details, including their avatar, name, bio, and stats.
4. Click the "View profile" link to visit the user's GitHub page.
5. Toggle between light and dark modes using the "Theme" button.
6. Click the portfolio link or GitHub logo to visit the developer's GitHub profile.
7. Click the "GitHub Searcher" logo to reset the application.

## Limitations

- **API Rate Limits**: The GitHub API has rate limits for unauthenticated requests (60 requests per hour). For heavy usage, consider adding authentication to increase the limit.
- **Basic Error Handling**: The application handles common errors (e.g., 404, network issues) but may not cover all edge cases.
- **Static Portfolio Link**: The portfolio link is hardcoded to `https://github.com/peterpontocom`.

## Future Improvements

- Add authentication to the GitHub API for higher rate limits.
- Include additional user data, such as recent repositories or contributions.
- Enhance error handling for more specific API error codes.
- Add loading states during API requests for better UX.
- Allow users to search for organizations or repositories in addition to user profiles.

## Credits

- **Developer**: Peterpontocom ([GitHub](https://github.com/peterpontocom))
- **Icons**: Phosphor Icons (via CDN)
- **Font**: Nunito (Google Fonts)
- **API**: GitHub API

## License

This project is open-source and available under the [MIT License](LICENSE).
