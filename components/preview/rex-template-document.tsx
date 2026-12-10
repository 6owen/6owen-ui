const destination = new URL("./rex-site/rex/", window.location.href)
destination.search = window.location.search
destination.hash = window.location.hash
window.location.replace(destination.href)
