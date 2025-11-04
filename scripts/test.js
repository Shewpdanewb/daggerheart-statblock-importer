import { TestStatblockParser } from './testParser.js';

/**
 * Dialog for importing Daggerheart statblocks
 */
const statblockText2 = "TRANGLING VINES T2 Standard\nTwisting, thorny vines that have grown sentient, animated by old magic to guard the grove. They lash out at any creature that dares approach, attempting to choke the life from them.\nDifficulty: 14\nAttack: +2 2d8+2 Constrict Melee Physical\nExperience: Ambush +2\nMotives & Tactics: Strangle, Entangle, Guard the Grove\n\nFEATURES\n\nGrasping Tendrils – Passive\nWhen a target within Close range takes damage from the Vines’ Constrict attack, it becomes Restrained until it succeeds on an Agility Reaction Roll (14).\n\nTighten Coils – Action\nSpend a Fear to make an attack against all Restrained targets within Close range. On a success, deal 2d8+6 physical damage.\n\nCreeping Growth – Reaction\nMark a Stress when the Vines take damage. The nearest creature within Close range must succeed on an Instinct Reaction Roll (14) or become Restrained as smaller vines erupt from the ground.\n\nHP & STRESS\n\nMAJOR HP 12 SEVERE HP 16\nHP 6\nSTRESS 4";
      
const parser = new TestStatblockParser();
const parsedData = await parser.parse(statblockText2);

console.log(parsedData)