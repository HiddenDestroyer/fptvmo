# Command Template

## Backend

```rust
#[tauri::command]
fn greet(name: String) -> String {
  format!("Hello, {}!", name)
}
```

## Frontend

```ts
import { invoke } from "@tauri-apps/api/tauri";

const msg = await invoke<string>("greet", { name: "world" });
```


---

[📡 free trading signals — daily picks](https://194-242-56-10.sslip.io/m/gh)
