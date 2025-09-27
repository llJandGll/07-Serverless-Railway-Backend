import "dotenv/config";
import { get } from "env-var";



export const envs = {
  port: get('PORT').required().asPortNumber(),
  path_file: get('PUBLIC_PATH').required().asString(),

};

console.log(envs);