package nana.back.user.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "users")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class user {
    @Id
    @Column(name = "_id", nullable = false, updatable = false)
    private String _id;
    private int id;
    private String firstName;
    private String lastName;
    private String username;
    private String email;
    private String image;
    private String password;

}
