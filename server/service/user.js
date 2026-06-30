module.exports = app => {
  const { $model, $helper } = app

  return {
    async login(username, password) {
      const user = await $model.user.findOne({ username })
      if (!user) {
        throw new Error('用户不存在！')
      }

      const verifyPass = await $helper.checkPassword(password, user.password)
      if (!verifyPass) {
        throw new Error('密码错误，请重试！')
      }

      const userObj = user.toObject()
      delete userObj.password
      const token = await $helper.createToken({ _id: user._id, username: user.username })

      return { access_token: token, userInfo: userObj }
    },

    async register(username, password, email) {
      if (!password) {
        throw new Error('密码不能为空!')
      } else if (password.length < 6) {
        throw new Error('密码长度不能少于6位!')
      } else if (password.length > 16) {
        throw new Error('密码长度不能超过16位!')
      }

      const existingUser = await $model.user.findOne({
        $or: [{ username }, { email }]
      })

      if (existingUser) {
        throw new Error('用户名或邮箱已被注册!')
      }

      const pass = await $helper.createPassword(password.toString())
      const userData = await $model.user.create({
        username,
        password: pass,
        email,
        name: username
      })

      const userObj = userData.toObject()
      delete userObj.password
      const token = await $helper.createToken({ _id: userData._id, username: userData.username })

      return { access_token: token, userInfo: userObj }
    },

    async getUserInfo(userId) {
      const user = await $model.user.findById(userId)
      if (!user) {
        throw new Error('用户不存在')
      }

      const userObj = user.toObject()
      delete userObj.password
      return userObj
    },

    async updateUserName(userId, name) {
      const user = await $model.user.findByIdAndUpdate(
        userId,
        { name },
        { new: true }
      )

      const userObj = user.toObject()
      delete userObj.password
      return userObj
    },

    async updateUserPass(userId, oldPassword, newPassword) {
      const user = await $model.user.findById(userId)
      const verifyPass = await $helper.checkPassword(oldPassword, user.password)
      if (!verifyPass) {
        throw new Error('原密码错误')
      }

      const pass = await $helper.createPassword(newPassword.toString())
      await $model.user.findByIdAndUpdate(userId, { password: pass })

      return {}
    }
  }
}
