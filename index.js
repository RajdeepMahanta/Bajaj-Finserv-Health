const express = require('express');
const app = express();

app.use(express.json());

app.post('/bfhl', (req, res) => {
    try {
        const { data } = req.body;

        if (!data || !Array.isArray(data)) {
            return res.status(400).json({
                is_success: false, 
                user_id: "your_full_name_ddmmyyyy", 
                message: "The 'data' field is required and must be an array."
            });
        }

        const user_id = "rajdeep_mahanta_29082025";
        const email = "rajdeep.mahanta2022@vitstudent.ac.in"; 
        const roll_number = "22BLC1404"; 

        const odd_numbers = []; 
        const even_numbers = [];
        const alphabets = []; 
        const special_characters = [];
        let sum = 0;
        const all_alphabets_flat = [];

        data.forEach(item => {
            if (!isNaN(parseFloat(item)) && isFinite(item)) {
                const num = Number(item);
                sum += num;
                if (num % 2 === 0) {
                    even_numbers.push(String(num)); 
                } else {
                    odd_numbers.push(String(num)); 
                }
            }
            else if (typeof item === 'string' && /^[a-zA-Z]+$/.test(item)) {
                alphabets.push(item.toUpperCase()); 
                all_alphabets_flat.push(...item.split(''));
            }
            else {
                special_characters.push(item);
            }
        });

        const reversed_alphabets = all_alphabets_flat.reverse();
        let concat_string = '';
        reversed_alphabets.forEach((char, index) => {
            if (index % 2 === 0) {
                concat_string += char.toUpperCase();
            } else {
                concat_string += char.toLowerCase();
            }
        });

        const response = {
            is_success: true, 
            user_id: user_id,
            email_id: email, 
            college_roll_number: roll_number, 
            odd_numbers: odd_numbers,
            even_numbers: even_numbers,
            alphabets: alphabets,
            special_characters: special_characters,
            sum: String(sum),
            concatenation_of_alphabets: concat_string
        };

        return res.status(200).json(response);

    } catch (error) {
        return res.status(500).json({
            is_success: false,
            user_id: "rajdeep_mahanta_29082025",
            message: "An internal server error occurred.",
            error_details: error.message
        });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});