use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;

use crate::models::Todo;

#[laravel::input(fills = Todo)]
#[validate(anyone)]
pub struct NewTodo {
    #[validate(required, max_length(255))]
    pub title: String,
}

pub async fn index() -> laravel::Result<Page> {
    let todos = Todo::query().latest(Todo::created_at).get().await?;

    Ok(inertia::render("Todos", props! { todos }))
}

pub async fn store(Valid(input): Valid<NewTodo>) -> laravel::Result<Redirect> {
    create!(Todo { completed: false, ..input }).await?;

    Ok(Redirect::back())
}

pub async fn update(mut todo: Todo) -> laravel::Result<Redirect> {
    let completed = !todo.completed;
    update!(todo { completed }).await?;

    Ok(Redirect::back())
}

pub async fn destroy(todo: Todo) -> laravel::Result<Redirect> {
    todo.delete().await?;

    Ok(Redirect::back())
}
