import { asyncHandler } from "../utils/async-handler.js";
import {generateContent} from "../services/ai.service.js";
import { ApiError } from "../utils/api-error.js";
import { ApiResponse } from "../utils/api-response.js";

const aiResponseGenerator = asyncHandler(async(req, res) => {
    const {code} = req.body;
    if(!code) {
        throw new ApiError(400, "Code is required"); 
    }
    const response = await generateContent(code);
    return res.status(200).json(new ApiResponse(200, {response}, "Response generated successfully"));
});

export {aiResponseGenerator};