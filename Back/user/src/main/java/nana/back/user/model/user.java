package nana.back.user.model;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class user {
    private String _id;
    private int id;
    private String firstName;
    private String lastName;
    private String username;
    private String email;
    private String image;
    private String password;

}
