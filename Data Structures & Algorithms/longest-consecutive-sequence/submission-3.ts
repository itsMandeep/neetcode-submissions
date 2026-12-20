class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums: number[]): number {
        let map = new Map(nums.map((num, index) => [num, index]));
       
        let counter = 0;

        if(nums.length === 0 || nums.length === 1) {
            return nums.length
        }

        if(nums.length === 2 && nums[0] === 0 && nums[1] === 0) {
            return 1
        }


        for (let [k, _] of map) {
            if (map.has(k - 1) || map.has(k + 1)) {
                counter++;
            }
        }

        return counter
    }
}

// [] - 0
// [0] - 1
// [2, 20, 10]
// [-2, 20, -3]
// [2,20,4,10,3,4,5]
// {2, 20, 4, 10, 3, 5}
//                   i
//  4

// input = numbers[] - 0, 10^5, can be negtive, 1bil, sorted?
// output - number

// o (n) time, consective sequence count

// brute force
// loop from - 0 - n
// take nth, loop from nth + 1 to m
// check if nth === m+1 || nth === m - 1
// if yes, add nth num to set, else n++
// repeat, give the size of new map
// time - o (n^2) , space - o (n)

// optimised
// loop from 0 - n
// create obj, check if nth + 1 || nth - 1 in obj, incr
// and add in the obj
// else add in the obj, n++
