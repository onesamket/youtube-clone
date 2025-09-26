const getAvatar = (username?: string) => {
    const user = username || "onesamket";
    return `https://github.com/${user}.png?size=40`;
};

    