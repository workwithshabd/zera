#!/usr/bin/env bun

import {Command} from 'commander'
import { runwakeup } from './tui/wakeup';

const program = new Command();

program
   .name("zera")
   .description(" this is an agent ")
   .version("0.1.1");


program
    .command("wakeup")
    .action(async ()=> {
    await runwakeup()
    });

await program.parseAsync(process.argv);

