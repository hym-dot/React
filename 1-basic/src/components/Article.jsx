import React from 'react'
import './Article.css'

function Article() {
    const user = {
        name: 'Alice',
        isLogin: true
    }
    return (
        <div>
            {user.isLogin ?
                (<div className="login">Login!</div>) : (<div className="logout">Logout...</div>)
            }
        </div>
    )
}

export default Article