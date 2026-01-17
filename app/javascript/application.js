// Configure your import map in config/importmap.rb. Read more: https://github.com/rails/importmap-rails
import "@hotwired/turbo-rails"
import "controllers"

const scrollBottom = () => {
    const messages = document.getElementById("messages");
    if (!messages) {
        return;
    }
    messages.scrollTop = messages.scrollHeight;
};

submit_message = function () {
    $('#message_body').on('keydown', function (e) {
        if (e.keyCode == 13) {
            $('button').click();
            scrollBottom();
            e.target.value = ";"
        }
    })
}

document.addEventListener("turbo:load", () => {
    if (window.jQuery && window.jQuery.fn && window.jQuery.fn.dropdown) {
        window.jQuery(".ui.dropdown").dropdown()
        $('.message .close')
            .on('click', function () {
                $(this)
                    .closest('.message')
                    .transition('fade')
                    ;
            })
            ;

    }
    scrollBottom();
    submit_message();

})

import "channels"

window.scrollBottom = scrollBottom;
