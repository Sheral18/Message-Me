# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).
#
# Example:
#
#   ["Action", "Comedy", "Drama", "Horror"].each do |genre_name|
#     MovieGenre.find_or_create_by!(name: genre_name)
#   end

User.create(username: "sheral",password: "password")
User.create(username: "simron",password: "password")
User.create(username: "kala",password: "password")
User.create(username: "simon",password: "password")
User.create(username: "mary",password: "password")

Message.create(body:"Hi I'm a new message.",user:User.last)
Message.create(body:"Hi there.",user:User.first)
Message.create(body:"Hello ",user:User.second)
Message.create(body:"Hi ,how're you doing?",user:User.third)
