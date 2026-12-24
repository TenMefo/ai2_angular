import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

const options = new URLSearchParams(location.search);
const theme = options.get("theme") || "";
if (["rose", "magenta", "cyan", "azure"].includes(theme)) document.documentElement.classList.add(theme);
document.documentElement.classList.toggle("dark", options.get("mode") === "dark");

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
