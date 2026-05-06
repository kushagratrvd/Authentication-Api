document.addEventListener('DOMContentLoaded', async () => {
    const token = localStorage.getItem('accessToken');
    if (!token) {
        window.location.href = '/authenticate.html';
        return;
    }

    try {
        const res = await axios.get('https://api.freeapi.app/api/v1/users/current-user', {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });

        const user = res.data.data;
        
        if (user.avatar && user.avatar.url) {
            document.getElementById('uAvatar').src = user.avatar.url;
        }
        
        document.getElementById('uName').textContent = user.username;
        document.getElementById('uEmail').textContent = user.email;
        document.getElementById('uRole').textContent = user.role;
        document.getElementById('userSubtitle').textContent = `Welcome back, ${user.username}`;

        document.getElementById('loading').style.display = 'none';
        document.getElementById('dashboardCard').style.display = 'block';
    } catch (err) {
        console.error(err);
        localStorage.removeItem('accessToken');
        window.location.href = '/authenticate.html';
    }

    document.getElementById('logoutBtn').addEventListener('click', async () => {
        try {
            await axios.post('https://api.freeapi.app/api/v1/users/logout', {}, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
        } catch (err) {
            console.error('Logout error', err);
        } finally {
            localStorage.removeItem('accessToken');
            window.location.href = '/authenticate.html';
        }
    });
});
