const res1 = {
  user_name: "alice",
  profile: { avatar_url: "a.png", bio: "Hi" },
};

const res2 = { user_name: "bob" };

const normalize = ({
  user_name = "unknown",
  profile: { avatar_url = "/default.png", bio = "" } = {},
  role = "member",
} = {}) => {
  return { user_name, avatar_url, bio, role };
};

console.log(normalize(res1));
// normalize(res2);
// { userName: 'alice', avatarUrl: 'a.png', bio: 'Hi', role: 'member' }
// { userName: 'bob', avatarUrl: '/default.png', bio: '', role: 'member' }
