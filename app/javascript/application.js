// Configure your import map in config/importmap.rb. Read more: https://github.com/rails/importmap-rails
import "@hotwired/turbo-rails"
import "controllers"

document.addEventListener("turbo:load", () => {
    if (window.jQuery && window.jQuery.fn && window.jQuery.fn.dropdown) {
        window.jQuery(".ui.dropdown").dropdown()
    }
})
