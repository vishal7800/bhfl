const express = require("express");

const router = express.Router();

router.post("/bfhl", (req, res) => {

    try {

        const data = req.body.data;

        const odd_numbers = [];
        const even_numbers = [];
        const alphabets = [];
        const special_characters = [];

        let sum = 0;
        let letters = "";

        data.forEach(item => {

            if (/^\d+$/.test(item)) {

                const num = Number(item);

                if (num % 2 === 0)
                    even_numbers.push(item);
                else
                    odd_numbers.push(item);

                sum += num;
            }

            else if (/^[a-zA-Z]+$/.test(item)) {

                alphabets.push(item.toUpperCase());

                letters += item;
            }

            else {
                special_characters.push(item);
            }
        });

        const reversed = letters.split("").reverse();

        const concat_string = reversed
            .map((ch, idx) =>
                idx % 2 === 0
                    ? ch.toUpperCase()
                    : ch.toLowerCase()
            )
            .join("");

        return res.status(200).json({
            is_success: true,
            user_id: "vishal_mishra_24072004",
            email: "vishalmishra24704@gmail.com",
            roll_number: "2310991363",

            odd_numbers,
            even_numbers,
            alphabets,
            special_characters,

            sum: sum.toString(),

            concat_string
        });

    } catch (err) {

        return res.status(500).json({
            is_success: false,
            message: err.message
        });
    }
});

module.exports = router;