import mongoose from 'mongoose';

const UserSchema = mongoose.Schema(
    {
        username: {
            type: String,
            required:[true,"Please enter your name"],
        },

        contactNumber: {
            type: Number,
            // required:[true,"Please enter your number"],
            default:0,
        },

        email: {
            type: String,
            required:[true,"Please enter your email"],
        },
    },
    {
        timestamps: true
    }
);

export const User = mongoose.model('User', UserSchema);