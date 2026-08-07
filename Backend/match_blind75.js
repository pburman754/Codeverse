const fs = require('fs');

const blind75 = [
  "Two Sum", "Best Time to Buy and Sell Stock", "Contains Duplicate", "Product of Array Except Self",
  "Maximum Subarray", "Maximum Product Subarray", "Find Minimum in Rotated Sorted Array",
  "Search in Rotated Sorted Array", "3Sum", "Container With Most Water", "Set Matrix Zeroes",
  "Spiral Matrix", "Rotate Image", "Word Search", "Longest Substring Without Repeating Characters",
  "Longest Repeating Character Replacement", "Minimum Window Substring", "Valid Anagram",
  "Group Anagrams", "Valid Parentheses", "Valid Palindrome", "Longest Palindromic Substring",
  "Palindromic Substrings", "Encode and Decode Strings", "Reverse Linked List", "Linked List Cycle",
  "Merge Two Sorted Lists", "Merge k Sorted Lists", "Remove Nth Node From End of List", "Reorder List",
  "Maximum Depth of Binary Tree", "Same Tree", "Invert Binary Tree", "Binary Tree Maximum Path Sum",
  "Binary Tree Level Order Traversal", "Serialize and Deserialize Binary Tree", "Subtree of Another Tree",
  "Construct Binary Tree from Preorder and Inorder Traversal", "Validate Binary Search Tree",
  "Kth Smallest Element in a BST", "Lowest Common Ancestor of a Binary Search Tree", "Implement Trie (Prefix Tree)",
  "Design Add and Search Words Data Structure", "Word Search II", "Climbing Stairs", "Coin Change",
  "Longest Increasing Subsequence", "Longest Common Subsequence", "Word Break", "Combination Sum",
  "House Robber", "House Robber II", "Decode Ways", "Unique Paths", "Jump Game", "Number of Islands",
  "Clone Graph", "Pacific Atlantic Water Flow", "Course Schedule",
  "Number of Connected Components in an Undirected Graph", "Graph Valid Tree", "Alien Dictionary",
  "Insert Interval", "Merge Intervals", "Non-overlapping Intervals", "Meeting Rooms", "Meeting Rooms II",
  "Binary Search", "Find Median from Data Stream", "Top K Frequent Elements", "Find the Duplicate Number",
  "Serialize and Deserialize BST", "Range Sum Query 2D - Immutable", "Number of 1 Bits", "Missing Number"
];

const allTitles = JSON.parse(fs.readFileSync('all_titles.json', 'utf8'));

// Exact match or very close match
const toKeep = [];
const blind75Lower = blind75.map(t => t.toLowerCase().replace(/[^a-z0-9]/g, ''));

allTitles.forEach(title => {
    const tLower = title.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (blind75Lower.includes(tLower)) {
        toKeep.push(title);
    }
});

console.log(`Total Problems in DB: ${allTitles.length}`);
console.log(`Blind 75 matched in DB: ${toKeep.length}/75`);
if (toKeep.length < 75) {
    console.log("We are missing some Blind 75 problems in our DB!");
}
console.log(`Will DELETE: ${allTitles.length - toKeep.length} problems`);

fs.writeFileSync('to_keep.json', JSON.stringify(toKeep, null, 2));
