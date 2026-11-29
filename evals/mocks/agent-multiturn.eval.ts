import { evaluate } from "@lmnr-ai/lmnr";
import { toolOrderCorrect, toolsAvoided, llmJudge } from "../evaluators";
import type { MultiTurnEvalData, MultiTurnResult, MultiTurnTarget, MultiTurnDatasetEntry } from "../types";


import dataset from "../data/agent-multiturn.json" with {type : "json"}

import { multiTurnExecuterWithMocks } from "../executors";

/**
 * eval flow: evaluate (iterate over data, call llm judge,  lmnr logging) --> multurnExecuter (mocking tools, calls llm which we want to test, return data as llm judge needs)
 * @param data 
 * @returns 
 */

const executor = async (data: MultiTurnEvalData) => {
    // this function is there so in case we want to do some filtering or data manipulation
    return multiTurnExecuterWithMocks(data);
}

evaluate({
    data: dataset as any,
    executor,
    evaluators: {
        outputQuality: async (output: any, target: any) => {
            if(!target) return 1;
            return llmJudge(output, target)
        }
    },
    config: {
        projectApiKey: process.env.LMR_API_KEY,
    },

    groupName: "agent-multiturn"
})