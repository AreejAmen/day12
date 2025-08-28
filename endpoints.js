const {app} = require('./index');
const {login} = require('./controllers/loginController')
const {register} = require('./controllers/registerController')
const {logout}  = require('./controllers/logout')
const {sendOtp} = require('./controllers/sendOtpController')
const {newPassword} = require('./controllers/newPasswordController') 
const  {addproduct} =require('./controllers/addproduct')
const {deleteproduct} =require('./controllers/deleteproduct')
const {editproduct} = require('./controllers/editproduct')
const  { getproduct , getproductbyId } =require('./controllers/getproduct')



app.post('/login', login)
app.post('/register', register)
app.post('/logout', logout)
app.post('/send-otp',sendOtp)
app.post('/new-password',newPassword)

app.post('/add-product', addproduct)

app.delete('/delete-product/:id', deleteproduct)

app.put('/edit-product/:id', editproduct)

app.get('/products', getproduct)
app.get('/products/:id', getproductbyId)
