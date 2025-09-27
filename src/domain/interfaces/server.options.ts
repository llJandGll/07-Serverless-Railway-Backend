import type { Router } from "express";

export interface IServerOptions {
  port: number;
  path_file?: string;
  router: Router;
}
