import passport from 'passport';
import jwt from 'passport-jwt';
import dotenv from 'dotenv';
import userModel from '../models/userModel.js';

dotenv.config();

const JWTStrategy = jwt.Strategy;
const ExtractJWT = jwt.ExtractJwt;

const cookieExtractor = req => {
    let token = null;
    if (req && req.cookies) {
        token = req.cookies['coderCookieToken'];
    }
    return token;
};

const initializePassport = () => {
    passport.use(
    "jwt",
    new JWTStrategy(
        {
        jwtFromRequest: ExtractJWT.fromExtractors([
        (req) => {
            let token = null;
            if (req && req.cookies) {
              token = req.cookies["coderCookieToken"]; // 👈 el nombre de tu cookie
            }
            return token;
            },
        ]),
        secretOrKey: process.env.JWT_SECRET, // 👈 tu secret
        },
        async (jwt_payload, done) => {
        try {
            return done(null, jwt_payload);
        } catch (error) {
            return done(error);
        }
        }
    )
    );
};

export default initializePassport;