App.chatroom = App.cable.subscriptions.create { channel: "ChatroomChannel" },

connected: ->

disconnected: ->

received: (data) ->
    $("#message-container").append data.foo
    scroll_bottom()
