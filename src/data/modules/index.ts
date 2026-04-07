import { sqli } from "./sqli";
import { xss } from "./xss";
import { cmdi } from "./cmdi";
import { lfi } from "./lfi";
import { csrf } from "./csrf";
import { ssrf } from "./ssrf";
import { idor } from "./idor";
import { xxe } from "./xxe";
import { authBypass } from "./auth-bypass";
import { fileUpload } from "./file-upload";
import { deserialization } from "./deserialization";
import { dockerOrchestration } from "./docker-orchestration";

export const vulnModules = [
  sqli,
  xss,
  cmdi,
  lfi,
  csrf,
  ssrf,
  idor,
  xxe,
  authBypass,
  fileUpload,
  deserialization,
  dockerOrchestration,
];
