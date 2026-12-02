use laravel::prelude::*;

use crate::http::handlers::{todos, welcome};

pub fn routes(route: &mut Router) {
    route.get("/", todos::index);
    route.post("/todos", todos::store);
    route.patch("/todos/{todo}", todos::update);
    route.delete("/todos/{todo}", todos::destroy);
    route.get("/welcome", welcome::show);

    route.fallback(async || laravel::abort(404));
}
