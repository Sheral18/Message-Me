class AddBodyAndUserToMessages < ActiveRecord::Migration[8.1]
  def change
    add_column :messages, :body, :text, null: false
    add_reference :messages, :user, null: false, foreign_key: true
  end
end
