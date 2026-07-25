require("dotenv").config();
const connectDb = require("./db");
const express = require("express");
const cors = require("cors");
const book = require("./Book");
const app = express();
const Ord = require("./Order");
app.use(cors());
app.use(express.json());
const nodemailer = require("nodemailer");
app.get("/", (req, res) => {
  res.send("backend is running");
});
const transport = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL,
    pass: process.env.EMAIL_PASS,
  },
});
// const transport = nodemailer.createTransport({
//   host: "smtp.gmail.com",
//   port: 465,
//   secure: true, // use SSL
//   auth: {
//     user: process.env.EMAIL,
//     pass: process.env.EMAIL_PASS, // MUST be a Google App Password
//   },
// });
transport.verify((error, success) => {
  if (error) {
    console.error("SMTP Error:", error);
  } else {
    console.log("SMTP Server is ready");
  }
});
app.post("/orders", async (req, res) => {
  try {
    const order = new Ord(req.body);

    // Save order first
    await order.save();

    // Send response immediately
    res.status(201).json({
      success: true,
      message: "Order placed successfully",
    });

    // Run emails in background
    void Promise.allSettled([
      transport.sendMail({
        from: process.env.EMAIL,
        to: req.body.email,
        subject: "Order Placed Successfully",
        html: `
          <p>Hello ${req.body.name},</p>
          <h2>Thank You For Your Order</h2>
          <p>Your order has been placed successfully.</p>
          <p>Total Amount: ₹${req.body.totalamount}</p>
          <p>Book Store Team</p>
        `,
      }),

      transport.sendMail({
        from: process.env.EMAIL,
        to: process.env.ADMIN_EMAIL,
        subject: "New Order Received",
        html: `
          <h2>New Order Alert</h2>
          <p><strong>Name:</strong> ${req.body.name}</p>
          <p><strong>Email:</strong> ${req.body.email}</p>
          <p><strong>Phone:</strong> ${req.body.phone}</p>
          <p><strong>Address:</strong> ${req.body.address}</p>
          <p><strong>Total Amount:</strong> ₹${req.body.totalamount}</p>
        `,
      }),
    ])
      .then((results) => {
        results.forEach((result, index) => {
          if (result.status === "rejected") {
            console.error(
              `Email ${index + 1} failed:`,
              result.reason
            );
          }
        });
      });

  } catch (error) {
    console.error("Order Error:", error);

    // Check if response is already sent
    if (!res.headersSent) {
      res.status(500).json({
        success: false,
        message: "Something went wrong while placing order",
      });
    }
  }
});
// app.post("/orders", async (req, res) => {
//   try {
//     const order = new Ord(req.body);
//     await order.save();

//     // Send HTTP response FIRST so the client isn't waiting
//     res.status(201).json({
//       success: true,
//       message: "Order placed successfully",
//     });

//     // Send both emails in parallel in the background
//     Promise.allSettled([
//       transport.sendMail({
//         from: process.env.EMAIL,
//         to: req.body.email,
//         subject: "Order Placed Successfully",
//         html: `
//           <p>Hello ${req.body.name},</p>
//           <h2>Thank You For Your Order</h2>
//           <p>Your order has been placed successfully.</p>
//           <p>Total Amount: ₹${req.body.totalamount}</p>
//           <p>Book Store Team</p>
//         `,
//       }),
//       transport.sendMail({
//         from: process.env.EMAIL,
//         to: process.env.ADMIN_EMAIL,
//         subject: "New Order Received",
//         html: `
//           <h2>New Order Alert</h2>
//           <p><strong>Name:</strong> ${req.body.name}</p>
//           <p><strong>Email:</strong> ${req.body.email}</p>
//           <p><strong>Phone:</strong> ${req.body.phone}</p>
//           <p><strong>Address:</strong> ${req.body.address}</p>
//           <p><strong>Total Amount:</strong> ₹${req.body.totalamount}</p>
//         `,
//       }),
//     ]).then((results) => {
//       results.forEach((result, idx) => {
//         if (result.status === "rejected") {
//           console.error(`Email ${idx + 1} failed:`, result.reason);
//         }
//       });
//     });

//   } catch (error) {
//     console.error("Order Error:", error);
//     res.status(500).json({
//       success: false,
//       message: "Something went wrong while placing order",
//     });
//   }
// });
// app.post("/orders", async (req, res) => {
//   try {
    
//     const order = new Ord(req.body);
//     await order.save();

    
//     await transport.sendMail({
//       from: process.env.EMAIL,
//       to: req.body.email,
//       subject: "Order Placed Successfully",
//       html: `
//         <p>Hello ${req.body.name},</p>
//         <h2>Thank You For Your Order </h2>
//         <p>Your order has been placed successfully.</p>
//         <p>Total Amount: ₹${req.body.totalamount}</p>
//         <p>Book Store Team</p>
//       `,
//     });

//     await transport.sendMail({
//       from: process.env.EMAIL,
//       to: process.env.ADMIN_EMAIL,
//       subject: "New Order Received ",
//       html: `
//         <h2>New Order Alert </h2>

//         <p><strong>Name:</strong> ${req.body.name}</p>
//         <p><strong>Email:</strong> ${req.body.email}</p>
//         <p><strong>Phone:</strong> ${req.body.phone}</p>
//         <p><strong>Address:</strong> ${req.body.address}</p>
//         <p><strong>Total Amount:</strong> ₹${req.body.totalamount}</p>
//       `,
//     });

//     res.status(201).json({
//       success: true,
//       message: "Order placed successfully",
//     });

//   } catch (error) {
//     console.log("Order Error:", error);

//     res.status(500).json({
//       success: false,
//       message: "Something went wrong while placing order",
//     });
//   }
// });
app.get("/books", async (req, res) => {
  try {
    const bks = await book.find();
    res.json(bks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

async function start() {
  await connectDb();
  try{
    app.listen(5000, ()=>{
      console.log("Server running");
    });
  } catch (err){
    console.error(err);
  }
}
start();

// const express = require("express");
// const cors = require("cors");
// const dotenv = require("dotenv");
// const connectDB = require("./db");
// const Book = require("./Book");
// const Order = require("./Order");
// dotenv.config();
// const app = express();
// app.use(cors());
// app.use(express.json());
// connectDB();

// app.get("/", (req, res) => {
//   res.send("Backend Working");
// });

// app.get("/api/books", async (req, res) => {
//   try {
//     const books = await Book.find();
//     res.json(books);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });
// // app.get("/books", async (req, res) => {
// //   try {
// //     const books = await Book.find();
// //     res.json(books);
// //   } catch (error) {
// //     res.status(500).json({mes : error.message});
// //   }
// // });
// app.get("/api/books/:id", async (req, res) => {
//   try {
//     const book = await Book.findById(req.params.id);
//     res.json(book);
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });

// app.post("/api/orders", async (req, res) => {
//   try {
//     const order = new Order(req.body);
//     await order.save();

//     console.log("New Order Received:", order);

//     res.json({
//       message: "Order placed successfully",
//       order
//     });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// });


