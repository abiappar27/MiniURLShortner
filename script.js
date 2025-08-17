function generateShortUrl() {
    const longUrl = document.getElementById("longUrl").value;
    const customCode = document.getElementById("customCode").value;
    if (!longUrl) { alert("Please enter a URL"); return; }

    // Check custom code
    let code = "";
    if (customCode) {
        code = customCode;
    } else {
        const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
        for (let i = 0; i < 6; i++) {
            code += chars.charAt(Math.floor(Math.random() * chars.length));
        }
    }

    const shortUrl = `http://short.ly/${code}`;

    // Display short URL + copy button
    document.getElementById("shortUrl").innerHTML = `<a href="${longUrl}" target="_blank" id="shortLink">${shortUrl}</a>`;
    document.getElementById("copyBtn").style.display = "inline-block";

    // Initialize click count
    let urlMap = JSON.parse(localStorage.getItem("urlMap")) || {};
    
    // Check if shortUrl already exists
    if(urlMap[shortUrl]) {
        alert("This code is already used! Please enter another custom code.");
        return;
    }

    urlMap[shortUrl] = { original: longUrl, clicks: 0 };
    localStorage.setItem("urlMap", JSON.stringify(urlMap));

    updateClickCount(shortUrl);

    // Add click event to short link
    document.getElementById("shortLink").addEventListener("click", function() {
        urlMap[shortUrl].clicks += 1;
        localStorage.setItem("urlMap", JSON.stringify(urlMap));
        updateClickCount(shortUrl);
    });
}
