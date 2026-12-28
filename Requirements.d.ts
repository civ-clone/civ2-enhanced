import {
  Condition,
  Requirement,
} from '@civ-clone/core-requirement/Requirement';
/** A city with water on its tile or next to it, which `Rules/City/build`'s own rules decide. */
export declare const coastalCity: Condition;
/** The entries that only describe: no rule is made from them. */
export declare const describedRequirements: Requirement[];
export default describedRequirements;
