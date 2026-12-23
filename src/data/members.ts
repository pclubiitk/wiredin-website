// Edit this file to update the members page.
// Add/remove entries in either array; every field except `name` is optional.
// Supported optional fields: role, quote, github, twitter, instagram, discord.

export interface Member {
	name: string;
	role?: string;
	quote?: string;
	github?: string;
	twitter?: string;
	instagram?: string;
	discord?: string;
}

// Current team — replace these placeholder entries with the real current members.
export const currentMembers: Member[] = [
	{
		name: "Siddhesh Mande",
		role: "web",
		quote: "1n.51d.3r",
		github: "skm183",
		discord: "phy.math",
		instagram: "sid.18.03"
	},
	{
		name: "Shantanu Maurya",
		role: "pwn · reversing",
		quote: "M3oW",
		github: "MShantanu110",
		discord: "meow_1230727",
		instagram: "shantanumaurya30"
	},
	{
		name: "Praharsh",
		role: "forensics",
		quote: "mort",
		github: "PC-1024",
		discord: "grey.kaiser"
	},
	{
		name: "Amritanshu Kumar",
		role: "forensics · OSINT",
		quote: "amritanshukumar2006",
		github:"amritanshu2006",
		instagram: "amritanshukumar2006"
	},
	{
		name: "Aryaman Das",
		role: "cryptography",
		quote: "coffee",
		github:"coffee007",
		discord: "coffee307",
		instagram: "aryaman.d37"
	},
	{
		name: "Aryan Anish",
		role: "web · OSINT",
		quote: "n0n@me",
		github:"aryananiish",
		discord: "cant.find.a.usernme",
		instagram: "aryananiish"
	}
];

// Y24 team members
export const y24Members: Member[] = [
	{
		name: "Ketan",
		role: "web",
		quote: "0xc1ph3rf0x",
		github: "Ketan-Agarwal",
		instagram: "ketan__aggarwal",
		discord: "granteast"
	},
	{
		name: "Ashish Gautam",
		role: "pwn · reversing",
		// quote: "Trust nothing. Verify everything.",
		github: "booker-de-witt",
		instagram: "Coral_AshG",
		discord: "imajinex"
	},
	{
		name: "Shivam Sah",
		role: "forensics",
		// quote: "Sometimes it's the people no one imagines anything of who do the things that no one can imagine.",
		github: "shivam-0806",
	},
	{
		name: "Abhinav Raj",
		role: "forensics · cryptography",
		github: "AbhinavRaj24",
		discord: "abhinav066977",
		instagram: "abhinav_raj_06",
	},
	{
		name: "Vishu Khare",
		role: "cryptography · osint",
		quote: "visk404",
    	github: "rocketpowerkille",
    	instagram: "vishukhare3444",
    	discord: "rocketpowerkille"
	}
];
